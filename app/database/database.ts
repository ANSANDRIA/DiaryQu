import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("diaryqu.db");

/**
 * Inisialisasi Database
 */
export function initDatabase() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS diary (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      image TEXT,
      locationName TEXT,
      latitude TEXT,
      longitude TEXT,
      date TEXT,
      time TEXT
    );
  `);
}

/**
 * Tambah Diary
 */
export function insertDiary(
  title: string,
  content: string,
  image: string,
  locationName: string,
  latitude: string,
  longitude: string,
  date: string,
  time: string,
) {
  db.runSync(
    `
      INSERT INTO diary
      (
        title,
        content,
        image,
        locationName,
        latitude,
        longitude,
        date,
        time
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [title, content, image, locationName, latitude, longitude, date, time],
  );
}

/**
 * Ambil semua diary
 */
export function getAllDiary() {
  return db.getAllSync(`
    SELECT *
    FROM diary
    ORDER BY id DESC
  `);
}

/**
 * Ambil satu diary berdasarkan ID
 */
export function getDiaryById(id: number) {
  return db.getFirstSync(
    `
      SELECT *
      FROM diary
      WHERE id = ?
    `,
    [id],
  );
}

/**
 * Update Diary
 */
export function updateDiary(
  id: number,
  title: string,
  content: string,
  image: string,
  locationName: string,
  latitude: string,
  longitude: string,
  date: string,
  time: string,
) {
  db.runSync(
    `
      UPDATE diary
      SET
        title = ?,
        content = ?,
        image = ?,
        locationName = ?,
        latitude = ?,
        longitude = ?,
        date = ?,
        time = ?
      WHERE id = ?
    `,
    [title, content, image, locationName, latitude, longitude, date, time, id],
  );
}

/**
 * Hapus Diary
 */
export function deleteDiary(id: number) {
  db.runSync(
    `
      DELETE FROM diary
      WHERE id = ?
    `,
    [id],
  );
}

/**
 * Cari diary berdasarkan judul
 */
export function searchDiary(keyword: string) {
  return db.getAllSync(
    `
      SELECT *
      FROM diary
      WHERE title LIKE ?
      ORDER BY id DESC
    `,
    [`%${keyword}%`],
  );
}

/**
 * Jumlah seluruh diary
 */
export function getTotalDiary() {
  const result = db.getFirstSync(
    `
      SELECT COUNT(*) AS total
      FROM diary
    `,
  ) as { total: number } | null;

  return result?.total ?? 0;
}

export default db;
