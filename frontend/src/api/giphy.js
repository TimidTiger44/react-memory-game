const giphyAPIkey = "3AjdoFYwimZ2cWrmObzWhU2jNU2dQRr5";
let baseUrl = "https://api.giphy.com/v1/stickers/search";

export const getGifInfo = async (stickerList) => {
    // create URL object
    const completeUrl = new URL(baseUrl);

    // create array for storing url for each sticker
    const stickerUrls = [];

    // append key to url
    completeUrl.searchParams.append("api_key", giphyAPIkey);
    completeUrl.searchParams.set("limit", 1);
    
    // create a url for each array item, store it in an array
    try {
            for (const item of stickerList) {
                // complete url with array item string
                completeUrl.searchParams.set("q", item);
                // fetch url 
                const response = await fetch(completeUrl);
                // throw error for HTTP response issue
                if (!response.ok) {
                    throw new Error(`HTTP Error ${response.status}: ${response.statusText}`);
                }
                // convert response object into json data
                const jsonInfo = await response.json();

                if (jsonInfo.data.length === 0) {
                    throw new Error(`No sticker found for ${item}`);
                }

                // pull urls from object
                const stickerUrl = jsonInfo.data[0].images.downsized_large.url

                // add json data to array
                stickerUrls.push(stickerUrl);
            };

            return stickerUrls

        } catch(error) {
            console.error(`Failed to fetch GIF data:`, error.message);
            throw error;
        }
}