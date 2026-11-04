interface FormParams { 
    url?: string, 
    method?: string 
}

type FieldParams = Record<string, string | number> & { as?: 'textarea' };

export { FormParams, FieldParams };