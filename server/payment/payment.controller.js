const APIContracts = require("authorizenet").APIContracts;
const APIControllers = require("authorizenet").APIControllers;
const SDKConstants = require("authorizenet").Constants;

exports.createPayment = async (req, res) => {
  try {
    const { cardNumber, expMonth, expYear, cvv, amount } = req.body;

    // Merchant Authentication
    const merchantAuth = new APIContracts.MerchantAuthenticationType();
    merchantAuth.setName(process.env.AUTH_NET_API_LOGIN_ID);
    merchantAuth.setTransactionKey(process.env.AUTH_NET_TRANSACTION_KEY);

    // Card Info
    const creditCard = new APIContracts.CreditCardType();
    creditCard.setCardNumber(cardNumber);
    creditCard.setExpirationDate(`${expYear}-${expMonth}`);
    creditCard.setCardCode(cvv);

    const paymentType = new APIContracts.PaymentType();
    paymentType.setCreditCard(creditCard);

    // Transaction Request
    const transactionRequest =
      new APIContracts.TransactionRequestType();

    transactionRequest.setTransactionType(
      APIContracts.TransactionTypeEnum.AUTHCAPTURETRANSACTION
    );

    transactionRequest.setPayment(paymentType);
    transactionRequest.setAmount(amount);

    const createRequest =
      new APIContracts.CreateTransactionRequest();

    createRequest.setMerchantAuthentication(merchantAuth);
    createRequest.setTransactionRequest(transactionRequest);

    const ctrl = new APIControllers.CreateTransactionController(
      createRequest.getJSON()
    );

    ctrl.setEnvironment(SDKConstants.endpoint.sandbox);

    ctrl.execute(() => {
      const response = ctrl.getResponse();
      const result =
        new APIContracts.CreateTransactionResponse(response);

      if (
        result.getMessages().getResultCode() ===
        APIContracts.MessageTypeEnum.OK
      ) {
        res.json({
          success: true,
          transactionId:
            result.getTransactionResponse().getTransId(),
        });
      } else {
        res.json({
          success: false,
          message: "Payment Failed",
        });
      }
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};