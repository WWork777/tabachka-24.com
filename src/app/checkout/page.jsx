"use client";
import "./style.scss";
import { useContext, useRef, useState, useMemo } from "react";
import { CartContext } from "@/cart/add/cart";
import "react-phone-input-2/lib/style.css";
import PhoneInput from "react-phone-input-2";
import Link from "next/link";

const CheckoutPage = () => {
  const [selectedMethod, setSelectedMethod] = useState("pickup");
  const [loading, setLoading] = useState(false);
  const {
    cartItems,
    removeFromCart,
    clearCart,
    addOne,
    deleteOne,
    calculateTotalPrice,
    hasSticks,
  } = useContext(CartContext);
  const totalPrice = useMemo(() => calculateTotalPrice(), [cartItems]);
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    lastName: "",
    phoneNumber: "",
    city: "",
    streetAddress: "",
    privacyConsent: false,
  });

  const totalQuantity = cartItems
    .filter((item) => item.type === "Пачка")
    .reduce((acc, item) => acc + item.quantity, 0);

  const hasBlock = cartItems.some((item) => item.type === "Блок");

  const onlyPacksAndBlocks = cartItems.every(
    (item) => item.type === "Пачка" || item.type === "Блок"
  );

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Введите имя";
    }

    if (!formData.phoneNumber) {
      newErrors.phoneNumber = "Введите номер телефона";
    } else if (formData.phoneNumber.replace(/\D/g, "").length < 11) {
      newErrors.phoneNumber = "Некорректный номер телефона";
    }

    if (selectedMethod === "delivery") {
      if (!formData.city.trim()) {
        newErrors.city = "Введите город";
      }

      if (!formData.streetAddress.trim()) {
        newErrors.streetAddress = "Введите адрес";
      }
    }

    if (!formData.privacyConsent) {
      newErrors.privacyConsent =
        "Требуется согласие на обработку персональных данных";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    let isValid = true;
    if (name === "lastName" || name === "city") {
      isValid = /^[а-яА-ЯёЁ\s-]*$/.test(value);
    } else if (name === "streetAddress") {
      isValid = /^[а-яА-ЯёЁ0-9\s-]*$/.test(value);
    }

    if (isValid) {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleConsentChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      privacyConsent: e.target.checked,
    }));
    if (errors.privacyConsent) {
      setErrors((prev) => ({
        ...prev,
        privacyConsent: "",
      }));
    }
  };

  const handlePhoneChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      phoneNumber: value,
    }));
    if (errors.phoneNumber) {
      setErrors((prev) => ({
        ...prev,
        phoneNumber: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (validateForm()) {
      const totalPrice = calculateTotalPrice();
      const site = "tabachka-24.com";

      const moscowCities = [
        "москва",
        "зеленоград",
        "троицк",
        "московский",
        "щербинка",
        "новая москва",
        "теплый стан",
        "коммунарка",
        "сосенки",
        "бутово",
        "внуково",
        "солнцево",
        "фили",
        "новокосино",
        "домодедово",
        "беляево",
        "ясенево",
        "царицыно",
        "марьино",
        "люблино",
        "вешняки",
        "печатники",
        "жулебино",
        "кузьминки",
        "чертаново",
        "якиманка",
        "измайлово",
        "митино",
        "куркино",
        "северное бутово",
        "южное бутово",
        "поселение десеновское",
        "поселение филимонковское",
        "поселение воскресенское",
        "поселение марушкинское",
        "поселение мосрентген",
        "поселение рязановское",
        "поселение соколово-мещерское",
        "поселение щаповское",
        "поселение краснопахорское",
        "поселение щербинка",
        "поселение первомайское",
        "поселение московский",
        "поселение троицк",
        "поселение шишкин лес",
        "поселение киёвский",
        "поселение калининец",
        "поселение аксиньино",
        "поселение былово",
        "поселение варварино",
        "поселение коготково",
        "поселение кленово",
        "поселение горчаково",
        "поселение крекшино",
        "поселение лесной городок",
        "химки",
        "мытищи",
        "балашиха",
        "люберцы",
        "реутов",
        "королев",
        "одинцово",
        "долгопрудный",
        "власиха",
        "видное",
        "щербинка",
        "котельники",
        "новокосино",
        "электросталь",
        "железнодорожный",
        "лазарево",
        "текстильщики",
        "новопеределкино",
        "северное тушино",
        // Дополнения:
        "апрелевка",
        "красногорск",
        "ленинский",
        "подольск",
        "дзержинский",
        "долгопрудный",
        "лобня",
        "ивантеевка",
        "фрязино",
        "софрино",
        "пушкино",
        "щелково",
        "жуковский",
        "раменское",
        "бронницы",
        "ликино-дулево",
        "электрогорск",
        "павловский посад",
        "старая купавна",
        "дмитров",
        "солнечногорск",
        "зеленоград",
        "кубинка",
        "наро-фоминск",
        "руза",
        "волоколамск",
        "истра",
        "чехов",
        "серпухов",
        "кашира",
        "столбовая",
        "лесной городок",
        "переделкино",
        "внуково",
        "раменки",
        "коньково",
        "тёплый стан",
        "ясенево",
        "медведково",
        "алтуфьево",
        "бибирево",
        "отрадное",
        "свиблово",
        "алексеевский",
        "рижский",
        "проспект мира",
        "сущёвский",
        "марфино",
        "останкино",
        "ростокино",
        "черкизово",
        "преображенское",
        "сокольники",
        "богородское",
        "метрогородок",
        "гольяново",
        "измайлово",
        "восточное измайлово",
        "северное измайлово",
        "коврово",
        "перово",
        "новогиреево",
        "вешняки",
        "выхино-жулебино",
        "рюмино",
        "капотня",
        "кузьминки",
        "лефортово",
        "нижегородский",
        "текстильщики",
        "южнопортовый",
        "печатники",
        "нагатино-садовники",
        "нагатинский затон",
        "даниловский",
        "донской",
        "нагорный",
        "нагатино",
        "зябликово",
        "братеево",
        "алма-атинская",
        "калитники",
        "котловка",
        "обручевский",
        "коньково",
        "беляево",
        "чёрёмушки",
        "академический",
        "гагаринский",
        "ленинский проспект",
        "якиманка",
        "арбат",
        "пресненский",
        "тверской",
        "мещанский",
        "красносельский",
        "басманный",
        "таганский",
        "замоскворечье",
        "хамовники",
        "якиманка",
        "крылатское",
        "кунцево",
        "филёвский парк",
        "фили-давыдково",
        "дорохово",
        "сетунь",
        "протвино",
        "пущино",
        "сергиев посад",
        "краснозаводск",
        "пересвет",
        "хотово",
        "абрамцево",
        "софрино",
        "пушкино",
        "ивантеевка",
        "фрязино",
        "королёв",
        "юбилейный",
        "лосино-петровский",
        "монино",
        "щёлково",
        "фридрихсгам",
        "старая купавна",
        "электроугли",
        "ликино-дулёво",
        "давыдово",
        "куровское",
        "егорьевск",
        "коломна",
        "воскресенск",
        "белоозёрский",
        "хорлово",
        "раменское",
        "жуковский",
        "быково",
        "красково",
        "малаховка",
        "удельная",
        "томилино",
        "красногорск",
        "нахабино",
        "опалиха",
        "архангельское",
        "ильинское",
        "степаново",
        "дедовск",
        "снегири",
        "холмогорка",
        "лесной",
        "поварово",
        "андреевка",
        "зеленоград",
        "крюково",
        "савёлки",
        "силино",
        "старое крюково",
        "александровка",
        "лужники",
        "матвеевское",
        "очаково",
        "ново-переделкино",
        "солнцево",
        "воробьёвы горы",
        "ленинские горы",
        "раменки",
        "проспект вернадского",
        "университет",
        "черёмушки",
        "новые черёмушки",
        "зюзино",
        "котловка",
        "обручевский",
        "гагаринский",
        "ленинский проспект",
        "якиманка",
        "арбат",
        "пресненский",
        "тверской",
        "мещанский",
        "красносельский",
        "басманный",
        "таганский",
        "замоскворечье",
        "хамовники",
        "якиманка",
        "крылатское",
        "кунцево",
        "филёвский парк",
        "фили-давыдково",
        "дорохово",
        "сетунь",
        "троицк",
        "красная пахра",
        "клёново",
        "первомайское",
        "киевский",
        "щербинка",
        "подольск",
        "климовск",
        "чехов",
        "серпухов",
        "протвино",
        "пущино",
        "липицы",
        "оболенск",
        "таруса",
        "апрелевка",
        "кокошкино",
        "лесной городок",
        "апрелевка",
        "селятино",
        "наро-фоминск",
        "кубинка",
        "тепловка",
        "зимёнки",
        "жуковка",
        "никольское",
        "петрово-дальнее",
        "ильинское",
        "павловская слобода",
        "бузланово",
        "снегири",
        "дубки",
        "жуковка",
        "горки-10",
        "барвиха",
        "раздоры",
        "ульяновка",
        "горки-2",
        "заречье",
        "дмитров",
        "яхрома",
        "долгие пруды",
        "львовский",
        "горшково",
        "сходня",
        "фирсановка",
        "подрезково",
        "зеленоград",
        "солнечногорск",
        "поварово",
        "андреевка",
        "поведники",
        "купавна",
        "старая купавна",
        "электроугли",
        "электросталь",
        "ногинск",
        "павловский посад",
        "электрогорск",
        "ликино-дулёво",
        "давыдово",
        "куровское",
        "егорьевск",
        "коломна",
        "воскресенск",
        "белоозёрский",
        "хорлово",
        "раменское",
        "жуковский",
        "быково",
        "красково",
        "малаховка",
        "удельная",
        "томилино",
        "люберцы",
        "котельники",
        "дзержинский",
        "железнодорожный",
        "балашиха",
        "реутов",
        "щелково",
        "фрязино",
        "королёв",
        "мытищи",
        "пушкино",
        "ивантеевка",
        "красногорск",
        "химки",
        "долгопрудный",
        "лобня",
        "зеленоград",
        "солнечногорск",
        "клин",
        "высоковск",
        "теряево",
        "покровка",
        "новопетровское",
        "истра",
        "дедовск",
        "снегири",
        "холмогорка",
        "лесной",
        "поварово",
        "андреевка",
        "солнечногорск",
        "поварово",
        "андреевка",
        "поведники",
        "купавна",
        "старая купавна",
        "электроугли",
        "электросталь",
        "ногинск",
        "павловский посад",
        "электрогорск",
        "ликино-дулёво",
        "давыдово",
        "куровское",
        "егорьевск",
        "коломна",
        "воскресенск",
        "белоозёрский",
        "хорлово",
        "раменское",
        "жуковский",
        "быково",
        "красково",
        "малаховка",
        "удельная",
        "томилино",
        "люберцы",
        "котельники",
        "дзержинский",
        "железнодорожный",
        "балашиха",
        "реутов",
        "щелково",
        "фрязино",
        "королёв",
        "мытищи",
        "пушкино",
        "ивантеевка",
        "красногорск",
        "химки",
        "долгопрудный",
        "лобня",
        "зеленоград",
        "солнечногорск",
        "клин",
        "высоковск",
        "теряево",
        "покровка",
        "новопетровское",
        "истра",
        "дедовск",
        "снегири",
        "холмогорка",
        "лесной",
        "поварово",
        "андреевка",
        "солнечногорск",
        "поварово",
        "андреевка",
        "поведники",
        "купавна",
        "старая купавна",
        "электроугли",
        "электросталь",
        "ногинск",
        "павловский посад",
        "электрогорск",
        "ликино-дулёво",
        "давыдово",
        "куровское",
        "егорьевск",
        "коломна",
        "воскресенск",
        "белоозёрский",
        "хорлово",
        "раменское",
        "жуковский",
        "быково",
        "красково",
        "малаховка",
        "удельная",
        "томилино",
        "люберцы",
        "котельники",
        "дзержинский",
        "железнодорожный",
        "балашиха",
        "реутов",
        "щелково",
        "фрязино",
        "королёв",
        "мытищи",
        "пушкино",
        "ивантеевка",
        "красногорск",
        "химки",
        "долгопрудный",
        "лобня",
        "зеленоград",
      ];

      const formattedCart = cartItems
        .map(
          (item) =>
            `- ${item.name} (${item.type || "обычный"}) x${item.quantity}: ${
              item.price
            } ₽`
        )
        .join("\n");

      const message = `
Заказ с сайта ${site}

Имя: ${formData.lastName}   
Телефон: +${formData.phoneNumber}
Способ доставки: ${selectedMethod === "delivery" ? "Доставка" : "Самовывоз"}
${
  selectedMethod === "delivery"
    ? `Город: ${formData.city}\nАдрес: ${formData.streetAddress}`
    : ""
}

Корзина:
${formattedCart}

Общая сумма: ${totalPrice} ₽
    `;

      let mess = "";
      if (selectedMethod === "pickup") {
        mess = `Здравствуйте!\n\nПолучили ваш заказ с сайта ${site} ✅\n\nНаш адрес для самовывоза:\nГ.Москва\nРимского-Корсакова 11к8\nОриентир пункт «OZON»\n\nОплата наличными ❗️❗️\n\nСообщите заранее, что планируете подъехать.\n\nПри желании, можем отправить ваш заказ Яндекс курьером или Доставистой. В таком случае, оплатить заказ необходимо переводом на карту.\n\nКорзина:\n${formattedCart}`;
      } else if (
        selectedMethod === "delivery" &&
        moscowCities.some((city) =>
          formData.city.trim().toLowerCase().includes(city)
        )
      ) {
        mess = `Здравствуйте!\n\nПолучили ваш заказ с сайта ${site} ✅\n\nЗаказы отправляем через Яндекс или Достависту, предварительно согласовав с вами стоимость доставки. Оплата за заказ - переводом на карту.\n\nМожем отправить в любое удобное для Вас время.\n\n❗️Первый заказ можно оплатить при получении курьеру Достависты (в пределах МКАД)\n\nКогда Вам было бы удобно принять заказ? 😊\n\nКорзина:\n${formattedCart}`;
      } else if (selectedMethod === "delivery") {
        mess = `Здравствуйте!\nПолучили ваш заказ с сайта ${site} ✅\n\nВ регионы отправляем через CDEK. Процесс следующий:\n\nВысылаем фото вашего заказа и накладную Cdek (отправка по договору, тарифы минимальные, доставка будет оплачена нами сразу и включена в общий счет).\nВысылаем вам реквизиты для оплаты.\n\nВсе посылки отправляются в день заказа.\nОтправка из Москвы ❗️\nНаложенным платежом не отправляем ❌❌❌\n\nОт Вас нужны след данные:\n\nФИО \nАдрес ближ ПВЗ СДЭК\n\nКорзина:\n${formattedCart}`;
      }

      try {
        const response = await fetch(
          "https://api.telegram.org/bot7364548522:AAEaH4P_aouLZevPDigO7gsWx5b0LlpEBVU/sendMessage",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              chat_id: "-1002155675591",
              text: message,
              parse_mode: "Markdown",
            }),
          }
        );

        const idInstance = "1103290542";
        const apiTokenInstance =
          "65dee4a31f1342768913a5557afc548591af648dffc44259a6";
        fetch(
          `https://api.green-api.com/waInstance${idInstance}/SendMessage/${apiTokenInstance}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chatId: `${formData.phoneNumber}@c.us`,
              message: mess,
            }),
          }
        );

        if (response.ok) {
          console.log("Сообщение успешно отправлено в Telegram и WhatsApp!");
          alert(
            "Ваш заказ был отправлен!\nВ ближайшее время с вами свяжется наш менеджер."
          );
          window.location.href = "/";
          clearCart();
        } else {
          console.error("Ошибка при отправке сообщения в Telegram");
        }
      } catch (error) {
        console.error("Ошибка при подключении к API", error);
      }
    }

    setLoading(false);
  };

  const handleExternalSubmit = () => {
    if (formRef.current) {
      formRef.current.requestSubmit();
    }
  };

  return (
    <div className="checkout-page">
      <div className="checkout-form">
        <h1>Оформление заказа</h1>
        <form onSubmit={handleSubmit} ref={formRef}>
          <div className="checkout-name">
            <h4>Контактные данные</h4>
            <input
              type="text"
              name="lastName"
              placeholder="Ваше имя"
              value={formData.lastName}
              onChange={handleInputChange}
            />
            {errors.lastName && (
              <p className="error" style={{ color: "red" }}>
                {errors.lastName}
              </p>
            )}

            <PhoneInput
              country={"ru"}
              value={formData.phoneNumber}
              onChange={handlePhoneChange}
              disableDropdown={true}
              onlyCountries={["ru"]}
              inputStyle={{
                width: "100%",
                fontSize: "16px",
                padding: "10px 20px",
                fontFamily: "inherit",
              }}
              placeholder="Введите номер телефона"
            />
            {errors.phoneNumber && (
              <p className="error" style={{ color: "red" }}>
                {errors.phoneNumber}
              </p>
            )}
          </div>

          <div className="checkout-delivery">
            <h4>Способ доставки</h4>
            <div className="checkout-delivery-method">
              <button
                type="button"
                className={selectedMethod === "pickup" ? "active" : ""}
                onClick={() => setSelectedMethod("pickup")}
              >
                Самовывоз
              </button>
              {onlyPacksAndBlocks && totalQuantity < 10 && !hasBlock ? (
                <button type="button" className={selectedMethod} disabled>
                  Доставка<br></br>
                  <span style={{ fontSize: "14px", color: "rgb(198, 58, 58)" }}>
                    Нужно 10 пачек или блок
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  className={selectedMethod === "delivery" ? "active" : ""}
                  onClick={() => setSelectedMethod("delivery")}
                >
                  Доставка
                </button>
              )}
            </div>

            {selectedMethod === "delivery" && (
              <div className="checkout-delivery-address">
                <input
                  type="text"
                  name="city"
                  placeholder="Город"
                  value={formData.city}
                  onChange={handleInputChange}
                />
                {errors.city && (
                  <p className="error" style={{ color: "red" }}>
                    {errors.city}
                  </p>
                )}

                <input
                  type="text"
                  name="streetAddress"
                  placeholder="Номер дома и название улицы"
                  value={formData.streetAddress}
                  onChange={handleInputChange}
                />
                {errors.streetAddress && (
                  <p className="error" style={{ color: "red" }}>
                    {errors.streetAddress}
                  </p>
                )}
              </div>
            )}

            {selectedMethod === "pickup" && (
              <div className="checkout-delivery-pickup">
                <p>
                  Забирать заказ по адресу:
                  <br />
                  г.Москва - ул. Римского-Корсакова, 11, корп 8 Ориентир: Пункт
                  "OZON" (САМОВЫВОЗ ОСУЩЕСТВЛЯЕТСЯ ПО СОГЛАСОВАНИЮ)
                </p>
              </div>
            )}
          </div>
        </form>
      </div>

      <div className="checkout-table">
        <h4>Ваша корзина</h4>
        {cartItems.length > 0 ? (
          <div>
            <ul className="cart-list">
              {cartItems.map((item) => (
                <li key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                  />
                  <div className="cart-item-info">
                    <div className="cart-item-name">
                      <p>{item.name}</p>
                      {item.type === "default" ? "" : <p>({item.type})</p>}
                    </div>
                    <div className="price">
                      <p>Количество: {item.quantity}</p>
                      <p>Цена: {item.price} ₽</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="checkout-total">
              <p>Итого:</p>
              <p>{calculateTotalPrice()} ₽</p>
            </div>
            <div className="checkout-privacy">
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  marginBottom: "15px",
                  fontSize: "14px",
                }}
              >
                <input
                  type="checkbox"
                  checked={formData.privacyConsent}
                  onChange={handleConsentChange}
                  style={{ width: "auto" }}
                />

                <Link
                  href="/policy"
                  style={{ color: "grey", textDecoration: "underline" }}
                >
                  Даю согласие на обработку своих персональных данных
                </Link>
              </label>
              {errors.privacyConsent && (
                <p
                  className="error"
                  style={{ color: "red", fontSize: "12px", marginTop: "4px" }}
                >
                  {errors.privacyConsent}
                </p>
              )}
            </div>
            <button onClick={handleExternalSubmit} disabled={loading}>
              {loading ? "Загрузка..." : "Заказать"}
            </button>
          </div>
        ) : (
          <div>
            <h5 style={{ textAlign: "center", marginTop: "30%" }}>
              Корзина пуста
            </h5>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;
