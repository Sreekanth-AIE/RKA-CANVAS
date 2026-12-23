import type { Photo } from '../../plugins/content/schema';

const shape = (photo: Photo) => photo.width / photo.height;

/** Width of a row compared with its height, when its photos stand side by side at the same height. */
export const rowShape = (row: Photo[]) => row.reduce((sum, photo) => sum + shape(photo), 0);

// How far a row is from the best look. 2.7 is two ordinary landscape photos next to each other.
const cost = (row: Photo[]) => {
  if (row.length === 1) return shape(row[0]) >= 1.6 ? 0.05 : 0.6;
  return Math.log(rowShape(row) / 2.7) ** 2 + (row.length > 3 ? 0.2 : 0);
};

/** Puts photos of any shape into rows without cropping them or changing their order. */
export const photoRows = (photos: Photo[]): Photo[][] => {
  const best: { cost: number; rows: Photo[][] }[] = [{ cost: 0, rows: [] }];
  for (let end = 1; end <= photos.length; end++) {
    const options = [];
    for (let start = Math.max(0, end - 4); start < end; start++) {
      const row = photos.slice(start, end);
      options.push({ cost: best[start].cost + cost(row), rows: [...best[start].rows, row] });
    }
    best.push(options.reduce((a, b) => (b.cost < a.cost ? b : a)));
  }
  return best[photos.length].rows;
};
