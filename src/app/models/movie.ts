export class Movie {
     constructor(
    public rank?: number,
    public title?: string,
    public description?: string,
    public image?: string,
    public year?: number,
    public genre?: string[],
    public imdb_link?: string
  ) {}
}
