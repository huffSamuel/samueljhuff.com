import { format } from 'date-fns';
import { transform } from 'lightningcss';
import htmlmin from 'html-minifier-terser';
import { minify } from 'terser';

function copyFavicons(eleventyConfig) {
  eleventyConfig.addPassthroughCopy('src/favicon.svg');
  eleventyConfig.addPassthroughCopy('src/favicon.ico');
  eleventyConfig.addPassthroughCopy('src/site.webmanifest');
  eleventyConfig.addPassthroughCopy('src/*.png');
}

function copyFonts(eleventyConfig) {
  eleventyConfig.addPassthroughCopy({
    'node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2':
      'assets/fonts/ibm-plex-sans-latin-400-normal.woff2',
    'node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2':
      'assets/fonts/ibm-plex-sans-latin-600-normal.woff2',
    'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2':
      'assets/fonts/ibm-plex-mono-latin-400-normal.woff2',
    'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2':
      'assets/fonts/ibm-plex-mono-latin-500-normal.woff2',
  });
}

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy('src/robots.txt');
  eleventyConfig.addPassthroughCopy('src/assets');
  eleventyConfig.addPassthroughCopy('src/_headers');
  copyFavicons(eleventyConfig);
  copyFonts(eleventyConfig);

  eleventyConfig.addFilter('cssmin', function (inputCode) {
    if (process.env.ELEVENTY_RUN_MODE !== 'build') {
      return inputCode;
    }

    let { code } = transform({
      code: Buffer.from(inputCode),
      minify: true,
      sourceMap: false,
    });
    return code;
  });

  eleventyConfig.addFilter('jsmin', async function (code) {
    if (process.env.ELEVENTY_RUN_MODE !== 'build') {
    }

    try {
      const minified = await minify(code, { toplevel: true });
      return minified.code;
    } catch (err) {
      console.error('Terser error: ', err);
      return code;
    }
  });

  eleventyConfig.addTransform('htmlmin', function (content) {
    // String conversion to handle `permalink: false`
    if ((this.page.outputPath || '').endsWith('.html')) {
      let minified = htmlmin.minify(content, {
        useShortDoctype: true,
        removeComments: true,
        collapseWhitespace: true,
      });

      return minified;
    }

    // If not an HTML output, return content as-is
    return content;
  });

  eleventyConfig.addFilter('date', function (date, dateFormat) {
    try {
      return format(date, dateFormat);
    } catch (err) {
      console.error('Failed to format date', err, date, dateFormat);
      return '';
    }
  });

  return {
    dir: {
      input: 'src',
      output: '_site',
    },
    pathPrefix: process.env.PATH_PREFIX || '/',
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
  };
}
