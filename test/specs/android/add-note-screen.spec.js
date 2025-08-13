import AddNoteScreen from '../../screenObjects/android/add-note.screen.js';
const addNoteScreen = new AddNoteScreen();

describe('Add notes',()=>{
    its('Skip Tutorial',async()=>{
        await addNoteScreen.clickOnSkipButon();
    });

    it('add a note ,save changes and verify note',async()=>{

        await addNoteScreen.clickOnAddNote();
        await addNoteScreen.clickOnText();
        await addNoteScreen.addTitle("Test1");
        await addNoteScreen.addNote('Sagar\nis a good\nBoy');
        await addNoteScreen.saveNote();

        await addNoteScreen.isEditButtonExisting();
        await addNoteScreen.isNoteDisplayed("Sagar\nis a good\nBoy");

    })
});