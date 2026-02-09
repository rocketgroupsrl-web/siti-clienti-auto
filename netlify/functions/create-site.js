exports.handler = async (event) => {
  try {
    const data = JSON.parse(event.body);

    console.log("SITO RICEVUTO:", data);

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Site received correctly" }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
