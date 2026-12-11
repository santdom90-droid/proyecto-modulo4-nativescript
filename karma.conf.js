module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    files: ['src/tests/**/*.spec.ts'],
    reporters: ['progress', 'junit'],
    junitReporter: {
      outputDir: 'reports',
      outputFile: 'junit-test-results.xml',
      useBrowserName: false,
    },
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: false,
    browsers: ['ChromeHeadless'],
    singleRun: true,
  });
};
