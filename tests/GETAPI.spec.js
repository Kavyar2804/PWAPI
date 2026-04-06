import{test, request, expect} from '@playwright/test'

let  reqcontxt

// test.beforeAll('before all hook to set base url for all test', async() => {

//   reqcontxt=await request.newContext({
//         baseURL: 'https://restful-booker.herokuapp.com',
//         extraHTTPHeaders:{
//             Accept: 'application/json'
//         }}
//     )

    
// });


// test('API testing for get type1', async({request}) => {

//     const resp1 = await request.get('https://restful-booker.herokuapp.com/booking',{
//         headers:{
//             Accept: 'application/json'
//         }
//     }) 
//     console.log(await resp1.json());
    
//     // here we are passing the request fixture to test
//     //here request is type of APIRequestContext
// });



// test('Get request type2', async() => {

//         //here request is type of API request
//     const reqcontext = await request.newContext({
//         baseURL: 'https://restful-booker.herokuapp.com',
//     extraHTTPHeaders:{
//         Accept: 'application/json'
//     }},
        
//     )
//         //here reqcontext is now type of APIRequestContext

//        const resp= await reqcontext.get('/booking')
//        console.log(await resp.json());    
// });


// test('get request type3 using before all', async() => {

//    const resp =  await reqcontxt.get('/booking')
//    console.log(await resp.json());
   
    
// });

// test('baseurl from config', async({request}) => {

//   const resp =   await request.get('/booking/104') // here i am giving booking ID
//   console.log(await resp.json());     
// });

// passing query parameter

// test('Passing query params', async({request}) => {

//   const resp =   await request.get('/booking?firstname=Josh&lastname=Allen')
//   console.log(await resp.json());  
// });


// test('Passing query params2', async({request}) => {

//   const resp =   await request.get('/booking',{
//     params:{
//         firstname:'Josh',
//         lastname: 'Allen'   //here you can provide n number of query param

//     }})
//   console.log(await resp.json());  
// });


// test('asserting the response', async({request}) => {

//   const resp =   await request.get('/booking/561')
//   console.log(await resp.json());  
//   expect(resp.status()).toBe(200) //valadating the status code
//   expect(resp.ok()).toBeTruthy() //
//   expect(await resp.json()).toMatchObject({
//   firstname: 'Josh',
//   lastname: 'Allen',
//   totalprice: 111,
//   depositpaid: true,
//   bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
//   additionalneeds: 'super bowls'
// })

// let respbody= await resp.json()
// expect(respbody.firstname).toEqual(expect.any(String))
// });


test('API validation with UI', async({request,page}) => {

  const resp= await request.get('https://api.demoblaze.com/entries')
  // console.log(await resp.json());
let res = await resp.json()
console.log(res.Items[0].title);

await page.goto('https://demoblaze.com/')
 await expect(page.getByRole('link',{name: 'Samsung galaxy s6'})).toHaveText(res.Items[0].title)

  
});


// console.log(!false);




