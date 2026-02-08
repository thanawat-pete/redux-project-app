import {
    ADD_PRODUCT,
    ADD_QUANTITY,
    REMOVE_QUANTITY
} from "./actionTypes";
import {
    ADD_TO_CART,
    REMOVE_FROM_CART,
    INCREASE_QUANTITY,
    DECREASE_QUANTITY
} from "../carts/actionTypes";
import {
    initialState
} from "./initialState";

const nextId = (items) => {
    return items.reduce((maxId, item) => Math.max(maxId, item.id), -1) + 1;
}

const productReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_PRODUCT:
            return [...state, {
                id: nextId(state),
                ...action.payload,
                price: parseInt(action.payload.price),
                quantity: parseInt(action.payload.quantity)
            }];
        case ADD_QUANTITY:
            return state.map((product) => {
                if (product.id === action.payload.id) {
                    return {
                        ...product,
                        quantity: product.quantity + action.payload.quantity
                    }
                } else {
                    return product
                }

            })
        case ADD_TO_CART:
            return state.map((product) => {
                if (product.id === action.payload.id) {
                    return {
                        ...product,
                        quantity: product.quantity - 1
                    }
                }
                return product
            })
        case INCREASE_QUANTITY:
            return state.map((product) => {
                if (product.id === action.payload.productId) {
                    return {
                        ...product,
                        quantity: product.quantity - 1
                    }
                }
                return product
            })
        case DECREASE_QUANTITY:
            return state.map((product) => {
                if (product.id === action.payload.productId) {
                    return {
                        ...product,
                        quantity: product.quantity + 1
                    }
                }
                return product
            })
        case REMOVE_FROM_CART:
            return state.map((product) => {
                if (product.id === action.payload.id) {
                    return {
                        ...product,
                        quantity: product.quantity + action.payload.quantity
                    }
                }
                return product
            })
        case REMOVE_QUANTITY:
            return state.map((product) => {
                if (product.id === action.payload.id) {
                    return {
                        ...product,
                        quantity: product.quantity - action.payload.quantity
                    }
                } else {
                    return product
                }
            })
        default:
            return state;
    }
};


export default productReducer;