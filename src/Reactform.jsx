import {useForm} from "react-hook-form";
import Button from "./Button";

function Validation(){
    const {
        register,
        handleSubmit,
        watch,
        formState:{error},

    }  = useForm();
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <label>First Name:</label>
                <input  {...register('firstName')}/>
            </div>
            <div>
                <label>second Name:</label>
                <input {...register('secondName')} />
            </div>
            {/* <Button type = "submit" text = "SUBMIT" /> */}
            <input type="submit" />
        </form>
        
    )
}
export default Validation;