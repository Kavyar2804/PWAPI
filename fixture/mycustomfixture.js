import {test as basetest} from '@playwright/test'

//giving alias name



export const test =basetest.extend({
    myfixture:async({}, use)=>{

        //here we can also pass predefined or custom any other fixture


    // here code will be divided into three parts

    //first is before part which will be executed when anyone request the fixture

    //next is use part which you are implementing(which you are going to use)

    //third part after part will get executed once your test got executed

         
    //this is test fixture
    const myfixture ='its my fuxture'
    console.log('before part of fixture');

    await use(myfixture) //pass the fixture which you would be using inside your test 

    //use method is going to execute your test
    
    console.log('after part of fixture');
    }  ,





      workerfixture:[ async({}, use)=>{


        const workerfixture='its my worker fixture'
        console.log('before part worker of fixture');
        await use(workerfixture)
        console.log('after part worker of fixture');

      },{scope:'worker'}]

   
})