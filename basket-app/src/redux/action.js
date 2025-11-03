import { types } from './types';

export function changeProductInputAction(value){
  return { type: types.PRODUCT_INPUT, payload: value }
}

export function addProductAction(name){
  return { type: types.ADD_PRODUCT, payload: name }
}

export function changeOrderNameInputAction(value){
  return { type: types.ORDER_NAME_INPUT, payload: value }
}

export function changeOrderAgeInputAction(value){
  return { type: types.ORDER_AGE_INPUT, payload: value }
}

export function changeOrderProductSelectAction(value){
  return { type: types.ORDER_PRODUCT_SELECT, payload: value }
}

export function changeOrderStatusSelectAction(value){
  return { type: types.ORDER_STATUS_SELECT, payload: value }
}

export function addOrderAction(order){
  return { type: types.ADD_ORDER, payload: order }
}

export function clearOrdersAction(){
  return { type: types.CLEAR_ORDERS }
}


