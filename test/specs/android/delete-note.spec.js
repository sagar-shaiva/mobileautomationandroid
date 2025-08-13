describe('Add notes',()=>{
    it('Skip Tutorial',async()=>{
        await $("//*[@text='SKIP']").click();

        await expect($("//*[@resource-id='com.socialnmobile.dictapps.notepad.color.note:id/empty_text']")).toBeDisplayed();
    });

    it('add a note ,save changes and verify note',async()=>{

        await $('//*[@text="Add note"]').click();
        await $('//*[@text="Text"]').click();

        //add title

        await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_title"]').addValue("Test2");


        //add note

        await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_note"]').addValue('Sagar\nis a good\nBoy');

        await driver.back();
        await driver.back();

});

it("Delete note and check the note in the trash",async()=>{
         await driver.back();
        const note = await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/title"]').getText();

        await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/title"]').click();

        await $('//*[@content-desc="More"]').click();
        await $('//*[@text="Delete"]').click();

        await driver.acceptAlert();
        await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/icon_nav"]').click();

        await $('//*[@text="Trash Can"]').click();

        const trashCanItem = await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/title"]');

        await expect(trashCanItem).toHaveText(note);
});
      





    
});