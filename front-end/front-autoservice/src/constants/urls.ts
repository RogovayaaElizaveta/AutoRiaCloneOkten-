const auth ='/auth'

const cars ='/cars'

const urls ={
    auth:{
        login:`${auth}/sign-in`,
        register:`${auth}/sign-up`,    
        refresh:`${auth}/refresh`,
        me:`${auth}/me`
    },
    cars
}


export {
    urls
}