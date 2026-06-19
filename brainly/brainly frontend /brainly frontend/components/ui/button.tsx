

 interface ButtonType{
    variant : "primary" | "secondary";
    size : "lg" | "md" | "sm";
    text : string;
    startIcon? : any;
    endIcon? : any;
    onClick : () => void;
}

export const ButtonUi = (props : ButtonType)=>{
    return <ButtonUi variant="secondary" size = "lg" text="djscsdcn" startIcon={"+"} endIcon={"-"} onClick={()=>{}}>

    </ButtonUi>
}
<ButtonUi  variant="secondary" size = "lg" text="djscsdcn" startIcon={"+"} endIcon={"-"} onClick={()=>{}}/>