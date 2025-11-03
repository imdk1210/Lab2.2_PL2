import { types } from "../types";

const initialState = {
  productInput: "",
  products: [],
  orderName: "",
  orderAge: "",
  orderProduct: "",
  orderStatus: "Доставлен",
  orders: []
}

export default function basketReducer(state = initialState, action){
  if(action.type === types.PRODUCT_INPUT){
    return { ...state, productInput: action.payload }
  } else if(action.type === types.ADD_PRODUCT){
    const name = (action.payload || '').trim();
    if(!name){ return state; }
    const nextProducts = [...state.products, name]
    const nextOrderProduct = state.orderProduct || name
    return { ...state, products: nextProducts, productInput: '', orderProduct: nextOrderProduct }
  } else if(action.type === types.ORDER_NAME_INPUT){
    return { ...state, orderName: action.payload }
  } else if(action.type === types.ORDER_AGE_INPUT){
    return { ...state, orderAge: action.payload }
  } else if(action.type === types.ORDER_PRODUCT_SELECT){
    return { ...state, orderProduct: action.payload }
  } else if(action.type === types.ORDER_STATUS_SELECT){
    return { ...state, orderStatus: action.payload }
  } else if(action.type === types.ADD_ORDER){
    const order = action.payload
    return { ...state, orders: [...state.orders, order], orderName: '', orderAge: '' }
  } else if(action.type === types.CLEAR_ORDERS){
    return { ...state, orders: [] }
  }
  return state;
}


