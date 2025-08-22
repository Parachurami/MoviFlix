export const TMDB_CONFIG = {
    BASE_URL:'https://api.themoviedb.org/3',
    API_KEY:process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers:{
        accept:'application/json',
        Authorization:`Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
};

export const fetchPopularMovies = async({query}:{query:string}) =>{
    const endpoint = query || query.trim() !== ''?`${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`: `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

    const res = await fetch(endpoint, {
        headers:TMDB_CONFIG.headers,
        method:'GET'
    })

    if(!res.ok) {
        // @ts-ignore
        throw new Error('Failed to fetch movies', res.statusText);
    }

    const data = await res.json();

    return data.results

}

export const fetchMovieDetails = async(movieId:string):Promise<MovieDetails> =>{
    try{
        const response = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`,{
            method:'GET',
            headers:TMDB_CONFIG.headers
        })

        if(!response.ok) throw new Error('An error occured getting movie details')

        const data = await response.json()
        return data;
    }catch(err){
        console.log(err)
        throw err
    }
}

// const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhODc5NDhlYzBmMjcwMmQxZDczMzUwNTIxMWJhMDc0ZiIsIm5iZiI6MTY5Mzg0NjE0Ni4xNTY5OTk4LCJzdWIiOiI2NGY2MGE4Mjc3ZDIzYjAxMGQ2ZTA2NTgiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.ZVoOvpVFl8DS_4HGQmxUCOIk5POH5Th1Dwa2PwyypJI'
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));