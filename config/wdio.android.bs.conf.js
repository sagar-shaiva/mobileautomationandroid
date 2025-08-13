import path from 'path';
import dotenv from 'dotenv'
import { config } from './wdio.shared.conf.js';

config.user = process.env.BROWSERSTACK_USER;
config.key = process.env.BROWSERSTACK_KEY;

config.specs = [
        '../test/specs/android/delete-note-screen*.js'
        
    ];

     config.capabilities=[{
            // capabilities for local Appium web tests on an Android Emulator
            platformName: 'Android',
            'appium:deviceName': 'Google Pixel 9',
            'appium:platformVersion': '15.0',
            'appium:automationName': 'UiAutomator2',
            'appium:app': "bs://9a06c7d1ff69139022e5b061b176f104e25759c5",
            'appium:autoGrantPermissions':true
        }];

        config.services=['browserstack'];

        export {config};