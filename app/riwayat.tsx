import React, { useCallback, useState } from "react";
import {
    Alert,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { router, useFocusEffect } from "expo-router";

import { deleteDiary, getAllDiary } from "./database/database";

type Diary = {
  id: number;
  title: string;
  content: string;
  image: string;
  locationName: string;
  latitude: string;
  longitude: string;
  date: string;
  time: string;
};

export default function Riwayat() {
  const [diaries, setDiaries] = useState<Diary[]>([]);

  const loadDiary = () => {
    const data = getAllDiary() as Diary[];
    setDiaries(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadDiary();
    }, []),
  );

  const hapusDiary = (id: number) => {
    Alert.alert("Hapus Momen", "Yakin ingin menghapus momen ini?", [
      {
        text: "Batal",
        style: "cancel",
      },
      {
        text: "Hapus",
        style: "destructive",
        onPress: () => {
          deleteDiary(id);
          loadDiary();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Riwayat Momen</Text>

      <FlatList
        data={diaries}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>Belum ada momen yang disimpan.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            {item.image !== "" && (
              <Image source={{ uri: item.image }} style={styles.image} />
            )}

            <Text style={styles.cardTitle}>{item.title}</Text>

            <Text style={styles.info}>📅 {item.date}</Text>

            <Text style={styles.info}>🕒 {item.time}</Text>

            <Text style={styles.info}>📍 {item.locationName}</Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.detailButton}
                onPress={() =>
                  router.push({
                    pathname: "/detail",
                    params: {
                      id: item.id.toString(),
                    },
                  })
                }
              >
                <Text style={styles.buttonText}>Lihat Detail</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => hapusDiary(item.id)}
              >
                <Text style={styles.buttonText}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
    marginBottom: 20,
  },

  empty: {
    textAlign: "center",
    marginTop: 60,
    fontSize: 16,
    color: "#777",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },

  image: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 12,
    resizeMode: "cover",
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  info: {
    fontSize: 14,
    color: "#555",
    marginBottom: 5,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  detailButton: {
    flex: 1,
    backgroundColor: "#2E7D32",
    padding: 12,
    borderRadius: 8,
    marginRight: 5,
    alignItems: "center",
  },

  deleteButton: {
    flex: 1,
    backgroundColor: "#D32F2F",
    padding: 12,
    borderRadius: 8,
    marginLeft: 5,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
