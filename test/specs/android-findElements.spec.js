describe('Android elements test',()=>{
    it('Find element by Accessibility ID',async ()=>{

        //find by accessibility id

        const appOption = await $('~App');

        //click on element

        await appOption.click();

        //assertion
        const actionBar = await $('~Action Bar');
        await expect(actionBar).toBeExisting();
    });
    
    it('Find element by class name',async ()=>{
        //Find element by class name

        const className = await $('android.widget.TextView');

        //assertion 

        expect(className).toHaveText("API Demos")
    });
    xit('Find element by Xpath',async ()=>{

        await $('//android.widget.TextView[@content-desc="Alert Dialogs"]').click();

        //find by resource id

        await $("//android.widget.Button[@resource-id='io.appium.android.apis:id/select_button']").click();
        
        //find by text 
        await $('//android.widget.TextView[@text="Command two"]').click();

        //find by class assertion

        const textAssertion = await $('//android.widget.TextView');

        await expect(textAssertion).toHaveText("You selected: 1 , Command two")


    });
    it("Find Elements by UiAutomator",async()=>{

        //find by text contains

        await $('android=new UiSelector().textContains("Alert")').click();
    });

    it("Find multiple items",async ()=>{

        const expectedList = ['API Demos',"Access'ibility",'Accessibility','Animation','App','Content','Graphics','Media','NFC','OS','Preference','Text','Views'];

        const actualList=[];

        //find multiple elements

        const textList = await $$("android.widget.TextView");


        //loop over array
        for(const element of textList){
            actualList.push(await element.getText());
        }

        await expect(actualList).toEqual(expectedList);
    });

    it.only('Working with text fields',async()=>{
        await $('~Views').click();
        await $('//*[@text="Auto Complete"]').click();
        await $('//*[@content-desc="1. Screen Top"]').click();

        //enter country name

        const textField = await $('//*[@resource-id="io.appium.android.apis:id/edit"]');
        await textField.addValue("Canada");

        //verify country name

        await expect(textField).toHaveText("Canada");
    })
})