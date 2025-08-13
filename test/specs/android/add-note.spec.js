describe('Add notes',()=>{
    it('Skip Tutorial',async()=>{
        await $("//*[@text='SKIP']").click();

        await expect($("//*[@resource-id='com.socialnmobile.dictapps.notepad.color.note:id/empty_text']")).toBeDisplayed();
    });

    it('add a note ,save changes and verify note',async()=>{

        await $('//*[@text="Add note"]').click();
        await $('//*[@text="Text"]').click();

        //add title

        await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_title"]').addValue("Test1");


        //add note

        await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_note"]').addValue('Sagar\nis a good\nBoy');

        await driver.back();
        await driver.back();

        await expect($('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_btn"]')).toBeExisting();

        await expect($('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/view_note"]')).toHaveText("Sagar\nis a good\nBoy");







    })
})