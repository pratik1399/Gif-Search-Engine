import request from "superagent";

const GIPHY_API_KEY = "BquenBDBYBzppmULUYe31wFoX4CsBHAj";
const GIPHY_SEARCH_URL = "https://api.giphy.com/v1/gifs/search";

export const buildGifSearchUrl = query => {
  return `${GIPHY_SEARCH_URL}?q=${encodeURIComponent(
    query
  )}&limit=20&rating=pg&api_key=${GIPHY_API_KEY}`;
};

export const searchGifs = (query, callback) => {
  request.get(buildGifSearchUrl(query), callback);
};
