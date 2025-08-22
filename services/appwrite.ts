import { Client, Databases, ID, Query } from 'react-native-appwrite'

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!

const client = new Client()
.setEndpoint('https://fra.cloud.appwrite.io/v1')
.setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!)
// .setPlatform('com.jnd.movieflix')

const database = new Databases(client)

export const updateSearchCount = async(query:string, movie:Movie) =>{
    try{
        const result = await database.listDocuments(DATABASE_ID,COLLECTION_ID,[
            Query.equal('searchTerm', query)
        ])

        if(result.documents.length > 0){
            console.log('Updating document')
            const existingDocument = result.documents[0];
            await database.updateDocument(
                DATABASE_ID,
                COLLECTION_ID,
                existingDocument.$id,
                {
                    count: existingDocument.count + 1
                }
            );
            console.log(`Document updated: ${existingDocument.searchTerm}`)
        }else{
            console.log('Creating document')
            await database.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                ID.unique(),
                {
                    count:1,
                    poster_url:`https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                    title:movie.title,
                    movie_id:movie.id,
                    searchTerm:query
                }
            )
            console.log(`Document created: ${query}`)
        }
        // console.log(result)
    }catch(err){
        console.log(err)
        throw err;
    }
}

export const getTrendingMovies = async():Promise<TrendingMovie[]|undefined> =>{
    try{
        const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID,[
            Query.limit(5),
            Query.orderDesc('count')
        ])
        return result.documents as unknown as TrendingMovie[]
    }catch(err){
        console.log(err)
        return undefined;
    }
}