import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addOrderAction, addProductAction, changeOrderAgeInputAction, changeOrderNameInputAction, changeOrderProductSelectAction, changeOrderStatusSelectAction, changeProductInputAction, clearOrdersAction } from "../redux/action";

function Basket(){
  const {
    productInput,
    products,
    orderName,
    orderAge,
    orderProduct,
    orderStatus,
    orders
  } = useSelector(state => state.basket)

  const dispatch = useDispatch()

  const onChangeProductInput = (e) => dispatch(changeProductInputAction(e.target.value))
  const onAddProduct = () => dispatch(addProductAction(productInput))

  const onChangeOrderName = (e) => dispatch(changeOrderNameInputAction(e.target.value))
  const onChangeOrderAge = (e) => dispatch(changeOrderAgeInputAction(e.target.value))
  const onSelectOrderProduct = (e) => dispatch(changeOrderProductSelectAction(e.target.value))
  const onSelectOrderStatus = (e) => dispatch(changeOrderStatusSelectAction(e.target.value))

  const canAddOrder = orderName.trim() && orderAge && orderProduct

  const onAddOrder = () => {
    if(!canAddOrder){ return; }
    const order = {
      name: orderName.trim(),
      age: Number(orderAge),
      product: orderProduct,
      status: orderStatus
    }
    dispatch(addOrderAction(order))
  }

  const onClearOrders = () => dispatch(clearOrdersAction())

  return (
    <div>
      <h2>Корзина заказов</h2>

      <div>
        <h3>1) Добавить товары</h3>
        <input
          type="text"
          placeholder="Название товара"
          value={productInput}
          onChange={onChangeProductInput}
        />
        <button onClick={onAddProduct}>Добавить товар</button>
        <div>
          {products.length === 0 ? (
            <p>Товары еще не добавлены</p>
          ) : (
            products.map((p, idx) => <p key={idx}>{p}</p>)
          )}
        </div>
      </div>

      <hr />

      <div>
        <h3>2) Добавление заказов</h3>
        <input
          type="text"
          placeholder="Имя"
          value={orderName}
          onChange={onChangeOrderName}
        />
        <input
          type="number"
          placeholder="Возраст"
          value={orderAge}
          onChange={onChangeOrderAge}
          min="0"
        />
        <select value={orderProduct} onChange={onSelectOrderProduct}>
          <option value="" disabled>Выберите товар</option>
          {products.map((p, idx) => (
            <option key={idx} value={p}>{p}</option>
          ))}
        </select>
        <select value={orderStatus} onChange={onSelectOrderStatus}>
          <option value="Доставлен">Доставлен</option>
          <option value="Не доставлен">Не доставлен</option>
        </select>
        <button onClick={onAddOrder} disabled={!canAddOrder}>Добавить заказ</button>
      </div>

      <hr />

      <div>
        <h3>3) Список заказов</h3>
        <button onClick={onClearOrders} disabled={orders.length === 0}>Очистить заказы</button>
        {orders.length === 0 ? (
          <p>Заказов пока нет</p>
        ) : (
          orders.map((o, idx) => (
            <div key={idx}>
              <b>{o.name}</b> ({o.age}) — {o.product} — {o.status}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Basket;


