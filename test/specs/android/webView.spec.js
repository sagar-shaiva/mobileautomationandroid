describe('WebView Tests', ()=>{

    it("Access external link and verify content in the browser",async()=>{
        await $("//*[@text='SKIP']").click();
        


        await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/icon_nav"]').click();

        //click on fb link

        await $('//*[@text="Like us on Facebook"]').click();

        console.log(await driver.getContext());

        console.log(await driver.getContexts());

        await driver.switchContext("WEBVIEW_chrome")

        //swicth back to app

        await driver.switchContext("NATIVE_APP");

        await driver.back();
        await $("//*[@text='Notes']").click();
        const addNoteText = await $('//*[@text="Add note"]');
        await expect(addNoteText).toBeDisplayed();

    })
});