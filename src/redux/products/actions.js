import {
    ADD_PRODUCT,
    ADD_QUANTITY,
    REMOVE_QUANTITY
} from "../products/actionTypes";

export const addProduct = (product) => {
    return {
        type: ADD_PRODUCT,
        payload: product,
    };
};
export const addQuantity = (id, quantity) => {
    return {
        type: ADD_QUANTITY,
        payload: {
            id,
            quantity
        },
    };
};
export const removeQuantity = (id, quantity) => {
    return {
        type: REMOVE_QUANTITY,
        payload: {
            id,
            quantity
        },
    };
};