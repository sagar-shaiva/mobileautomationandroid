import {$,$$,expect,driver} from '@wdio/globals';

export default class DeleteNoteScreen {
  constructor(){



  }

  async skipTutorial(){
        await $("//*[@text='SKIP']").click();

        await expect($("//*[@resource-id='com.socialnmobile.dictapps.notepad.color.note:id/empty_text']")).toBeDisplayed();
  }

  async addNote(title, content){
      await $("//*[@text='Add note']").click();
      await $("//*[@text='Text']").click();

      //add title
      await $("//*[@resource-id='com.socialnmobile.dictapps.notepad.color.note:id/edit_title']").addValue(title);

      //add note
      await $("//*[@resource-id='com.socialnmobile.dictapps.notepad.color.note:id/edit_note']").addValue(content);

      await driver.back();
      await driver.back();

  }

  async goBack(){
    await driver.back();
  }

  async getNoteTitle(){
    return await $("//*[@resource-id='com.socialnmobile.dictapps.notepad.color.note:id/title']").getText();
  }

  async clickOnTitle(){
          await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/title"]').click();

  }

  async clickOnMore(){
        await $('//*[@content-desc="More"]').click();

  }

  async clickOnDelete(){
        await $('//*[@text="Delete"]').click();

  }
    async clickOnAccept(){
        await driver.acceptAlert();
    }

    async clickOnNav(){
        await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/icon_nav"]').click();

    }

    async clickOnTrashCan(){
        await $('//*[@text="Trash Can"]').click();

    }


    async verifyTrashCanItem(note){

        const trashCanItem = await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/title"]');

        await expect(trashCanItem).toHaveText(note);
    }

}