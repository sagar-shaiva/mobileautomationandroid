import {$,$$,expect,driver} from '@wdio/globals';


export default class AddNoteScreen {
  constructor(){



  }

  async clickOnSkipButon(){
        await $("//*[@text='SKIP']").click();

        await expect($("//*[@resource-id='com.socialnmobile.dictapps.notepad.color.note:id/empty_text']")).toBeDisplayed();
    

  }

  

  async clickOnAddNote(){
    await $("//*[@text='Add note']").click();
  }

  async clickOnText(){
    await $("//*[@text='Text']").click();
  }

  async addTitle(title){
    await $("//*[@resource-id='com.socialnmobile.dictapps.notepad.color.note:id/edit_title']").addValue(title);
  }

  async addNote(note){
    await $("//*[@resource-id='com.socialnmobile.dictapps.notepad.color.note:id/edit_note']").addValue(note);
  }

  async saveNote(){
    await driver.back();
    await driver.back();
  }

  async isEditButtonExisting(){
    await expect($("//*[@resource-id='com.socialnmobile.dictapps.notepad.color.note:id/edit_btn']")).toBeExisting();
  }

  async isNoteDisplayed(note){
    await expect(await $("//*[@resource-id='com.socialnmobile.dictapps.notepad.color.note:id/view_note']").getText()).toEqual(note);

  }

}