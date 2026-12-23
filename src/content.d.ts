declare module 'virtual:content' {
  type Content = import('../plugins/content/schema').Content;
  export const site: Content['site'];
  export const home: Content['home'];
  export const about: Content['about'];
  export const team: Content['team'];
  export const works: Content['works'];
  export const contact: Content['contact'];
  export const instagram: Content['instagram'];
  export const categories: Content['categories'];
  export const projects: Content['projects'];
}
