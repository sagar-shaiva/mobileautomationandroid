import DeleteNoteScreen from "../../screenObjects/android/delete-note.screen";

describe("DeleteNoteScreen",()=>{

    it("deletenote",async()=>{

        const deleteNoteScreen = new DeleteNoteScreen();
        await deleteNoteScreen.skipTutorial();
        await deleteNoteScreen.addNote("Test Title", "Test Content");
        await deleteNoteScreen.goBack();
        // await deleteNoteScreen.goBack();
        const note = await deleteNoteScreen.getNoteTitle();
        await deleteNoteScreen.clickOnTitle();
        await deleteNoteScreen.clickOnMore();
        await deleteNoteScreen.clickOnDelete();
        await deleteNoteScreen.clickOnAccept();
        await deleteNoteScreen.clickOnNav();
        await deleteNoteScreen.clickOnTrashCan();
        await deleteNoteScreen.verifyTrashCanItem(note);

    })
})