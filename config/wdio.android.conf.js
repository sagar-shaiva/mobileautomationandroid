import path from 'path';

import { config } from './wdio.shared.conf.js';

config.port = 4723;

config.specs = [
    '../test/specs/android/delete-note-screen.spec*.js'
];

   config.capabilities=[{
      // capabilities for local Appium web tests on an Android Emulator
      platformName: 'Android',
      'appium:deviceName': 'Pixel 9',
      'appium:platformVersion': '16.0',
      'appium:automationName': 'UiAutomator2',
      'appium:app': path.join(process.cwd(),'app/android/ColorNote+Notepad.apk'),
      'appium:autoGrantPermissions':true,
    }];

config.services = [['appium', {
    args: {
      relaxedSecurity: true
    },
    logPath: './'
  }]];



        export {config};