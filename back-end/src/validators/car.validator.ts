import joi from "joi";


export class CarValidator {
    private static name =joi.string().min(2).max(255).trim();
    private static price =joi.number().min(1).max(1_000_000);
    private static model =joi.string().min(2).max(200).trim();
    
    
    public static create =joi.object({
        name:this.name.required(),
        price:this.price.required(),
        model:this.model.required(),
    
    });
}