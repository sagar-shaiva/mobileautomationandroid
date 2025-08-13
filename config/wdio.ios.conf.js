import path from 'path';

import { config } from './wdio.shared.conf.js';

config.port = 4723;

config.specs = [
        '../test/specs/ios/delete-note-screen*.js'
        
    ];

     config.capabilities=[{
            // capabilities for local Appium web tests on an Android Emulator
            platformName: 'Android',
            'appium:deviceName': 'Pixel 9',
            'appium:platformVersion': '16.0',
            'appium:automationName': 'UiAutomator2',
            'appium:app': path.join(process.cwd(),'app/ios/ColorNote+Notepad.apk'),
            'appium:autoGrantPermissions':true
        }];

        export {config};