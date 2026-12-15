interface FormParams { 
    url?: string, 
    method?: string 
}


type FieldParams = Record<string, string | number | Record<string, string | number>>;

export { FormParams, FieldParams };