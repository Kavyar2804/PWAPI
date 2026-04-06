import{test, expect} from '@playwright/test'

test('postapi', async({request}) => {
    // here we are trying to get baseurl from config
    const resp= await request.post('/booking',{ //passing the resource
        data:{
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"

   
}})

 const resbody= await resp.json()
 console.log(resbody);
  expect(await resp.status()).toBe(200)
expect(await resp.statusText()).toBe('OK')
// expect (resp.ok()).toBeTruthy() //if status is ok then you can use this otherwise use status text

expect(resbody.booking).toMatchObject( {
    firstname: 'Jim',
    lastname: 'Brown',
    totalprice: 111,
    depositpaid: true,
    bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
    additionalneeds: 'Breakfast'
  })

  expect(resbody.booking.additionalneeds).toEqual('Breakfast')
  expect(resbody.booking.lastname).toEqual(expect.anything())

 
    
});