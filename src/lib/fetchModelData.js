/**
 * fetchModel - Веб серверээс моделийг авна.
 *
 * @param {string} url      GET хүсэлт явуулах URL.
 *
 * @returns GET хүсэлтийн хариултыг JSON объект болгон задлаад, нэг объектын
 * "data" нэртэй шинжид хийж дүүргэсэн Promise буцаана. Хүсэлт алдаатай бол
 * Promise нь дараах шинжүүдийг агуулсан объектоор татгалзана (reject):
 * {number} status          HTTP хариултын төлөв
 * {string} statusText      xhr хүсэлтийн statusText
 */
function fetchModel(url) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const response = JSON.parse(xhr.responseText)

        resolve({ 
          data: response 
        });
        } catch (error){
          reject({
            status: xhr.status,
            statusText: 'JSON задлахад алдаа гарлаа: ' + error.message
          });
        }
    } else {
      reject({
        status: xhr.status,
        statusText: xhr.statusText
      });
    };
  };
  
  xhr.onerror = function () {
    reject({
      status: xhr.status,
      statusText: 'Сервертэй холбогдоход алдаа гарлаа.'
      });
    }

  
  xhr.send();
  });
}

export default fetchModel;
