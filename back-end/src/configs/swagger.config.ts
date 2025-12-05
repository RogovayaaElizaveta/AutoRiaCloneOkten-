import { response } from "express";
import { boolean, required } from "joi";
import  {OpenAPIV3} from "openapi-types";

const swaggerDocument:OpenAPIV3.Document ={
    openapi:"3.0.0",
    info:{
        title: "CarAPI Documentation " ,
        version:"1.0.0",
       description:"API documentation for cars",

    },
    servers:[
         {
            url: "http://localhost:7000",
            description:"Local server"

         }
    ],
    tags:[
        {
            name:"Auth",
            description:"Authentication endpoints"
        },
       {
        name:"Car",
        description:"Car endpoints",
       }
    ],
   paths:{
components:{
    securitySchemas:{
    bearerAuth:{
        type:"http",
        scheme:"bearer",
        bearerFormat:"JWT",
    },
    },
},
},
   path:{ "/auth/sign-up":{
        post:{
            tags:["Auth"],
            summary:"Register new user",
            requestBody:{
                required:true,
                content:{
                    "application/json":{
                        schema:{
                            type:"object",
                            properties:{
                                email:{type:"string",
                                format:"email"},
                                password:{type:"string",
                                format:"password"},
                                name:{type:"string"},
                                age:{type:"integer"}
                            },
                             required:[ "email","password","name","surname","age"]
                        },
                    },
                },
            },
            response:{
                "201":{
                    description:"User successfully registered",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    email:{type:"string"},
                                    role:{type:"string"},
                                    name:{type:"string"},
                                    surname:{type:"string"},
                                    age:{type:"integer"},
                                    avatar:{type:"string"},
                                    isActive:{type:"boolean"},
                                    isDelete:{type:"boolean"},
                                    isVerified:{type:"boolean"},
                                    _id:{type:"string"},
                                    createdAt:{type:"string"},
                                    updatedAt:{type:"string"}
                                },
                            },
                            tokens:{
                                type:"object",
                                properties:{
                                    accessToken:{},
                                    refreshToken:{},
                                }
                            }
                        }
                    }
                },
                "404":{
                   description:"Bad request",
                   content:{
                    "application/json":{
                        schema:{
                            type:"object",
                            properties:{
                                status:{
                                    type:"string",
                                    default:400,
                                },
                                message:{type:"string"}
                            },
                            
                        }
                    }
                   }
                }
            }
        }
    },
    "/auth/sign-in":{
        post:{
            tags:['Auth'],
            summary:"Login user",
            requestBody:{
                required:true,
                content:{
                "application/json":{
                    type:"object",
                    properties:{
                    email:{type:"string ",
                        format:"email"

                    },
                   password:{type:"string",
                    format:"password"

                   },
                   required:["email",
                    "password"
                   ],
                },
                },
            },
            response:{
                "200":{
                    description:"",
                    content:{
                        "application/json":{
                            schema:{
                                type:"",
                                properties:{
                                    accessToken:{},
                                    refreshToken:{}
                                },
                            },
                        },
                    },
                },
            },
        },
    },
    "/cars":{
        get:{
            tags:["Cars"],
            summary:"Get all cars with pagination and filters ",
            security:[{bearerAuth:[]}],
            parameters:[{
            name:"",
            in:"",
            description:"",
            schema:{type:"integer"  ,default:10}
            },
            {
                name:"page",
                in:"query",
                description:"",
                schema:{type:"integer",default:1},
            },
            {
                name:"price",
                in:"query",
                description:"",
                schema:{type:"integer"},
            },
            {
                name:"model",
                in:"query",
                description:"",
                schema:{type:"integer"}
            },
        ],
        response:{
            "200":{
                description:"List of cars with pagination",
                content:{
                    "application/json":{
                        schema:{
                            type:"object",
                            properties:{
                                totalItem: {

                                    type:"integer",
                                    totalPage:{type:"integer"},
                                    prevPage:{type:"boolean"},
                                    nextPage:{type:"boolean"},
                                    data:{
                                        type:"array",
                                        items:{
                                            type:"object",
                                            properties:{
                                                _id:{type:"string"},
                                                name:{type:"string"},
                                                price:{type:"number"},
                                                model:{type:"string"}
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        }
    },
    "/users/{userId}":{
        get:{
            tags:['Users'],
            summary:"Get user by id",
            parameters:[{name:"userId",
                in:"path",
                description:"Get user by id",
                required:true,
                schema:{}
            }],
            response:{
                "200":{
                    description:"Successfully get user by id",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    email:{type:"string"},
                                    role:{type:"string"},
                                    name:{type:"string"},
                                    surname :{type:"string"},
                                    age:{type:"number"},
                                    avatar:{type:"string"},
                                    isActive:{type:"boolean"},
                                    isDelete:{type:"boolean"},
                                    isVerified:{type:"boolean"},
                                    _id:{type:"string"},
                                    createdAt:{type:"string"},
                                    updatedAt:{type:"string"}
                                }
                            }
                        }
                    }
                }
            }
        }
    }
   },
  

}
}

export {swaggerDocument ,swaggerUI};