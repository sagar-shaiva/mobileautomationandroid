describe("Android native feature test",()=>{
    it("Access an activity directly",async ()=>{

        //access activity
        await driver.startActivity('io.appium.android.apis','io.appium.android.apis.app.AlertDialogSamples');

        //pause

        await driver.pause(3000);

        //assertion

        await expect($("//*[@text='App/Alert Dialogs']")).toBeExisting();
    });

    it("Working with dialog boxes",async ()=>{
        //access activity
        await driver.startActivity('io.appium.android.apis','io.appium.android.apis.app.AlertDialogSamples');


        //click on first dialog

        await $("//*[@resource-id='io.appium.android.apis:id/two_buttons']").click();

        
        //get alert text

        console.log('Alert text-->',await driver.getAlertText());


        //accept alert
        await driver.acceptAlert();

        //dismiss alert
        // await driver.dismissAlert();

        //click on ok button

        // await $('//*[resource-id="android:id/button1"]').click();

        //assertion

        await expect($('//*[@resource-id="android:id/alertTitle"]')).not.toBeExisting();



    });

    it("Vertical scrolling",async()=>{
        await driver.startActivity('io.appium.android.apis','.view.Gallery1');


        // await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollTextIntoView("Secure Surfaces")').click();
        await $('android=new UiScrollable(new UiSelector().scrollable(true)).setAsHorizontalList().scrollForward()');
        await $('android=new UiScrollable(new UiSelector().scrollable(true)).setAsHorizontalList().scrollBackward()');

    });

    it.only('Working with date picker',async()=>{
        //access the date picker

        await driver.startActivity('io.appium.android.apis','.view.DateWidgets1');

        //get current date

        const date = await $("//*[@resource-id='io.appium.android.apis:id/dateDisplay']");

        const currentDate = await date.getText();

        //click on change the  date button 

        await $('~change the date').click();

        //scroll right to the next month

        await $('android=new UiScrollable(new UiSelector().scrollable(true)).setAsHorizontalList().scrollForward()');

        //click on new date

        await $('//*[@text="5"]').click();

        // click on ok

        await $('//*[@resource-id="android:id/button1"]').click();


        await expect(await date.getText()).not.toEqual(currentDate);

        




    })
})