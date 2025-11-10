import React from "react";
import { View, Text, TextInput, ScrollView, TouchableOpacity, Image, StyleSheet } from "react-native";
import {  MaterialIcons ,Ionicons } from "@expo/vector-icons";

export default function LibraryScreen() {
  return (
    <View style={styles.container}>
      
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 10 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <MaterialIcons name="equalizer" size={28} />
                        <Text style={{ fontSize: 20, fontWeight: 'bold' }}>HealthCast</Text>
                    </View>
                    <View>
                        <Image
                            style={{ width: 40, height: 40, borderRadius: 20 }}
                            source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPFNeUn89NkscCQdePBFlIp7ixL81eU9pY3g&s" }}
                        />
                    </View>
                </View>
      
      <Text style={styles.title}>Library</Text>
      <Text style={styles.subtitle}>Doctor’s approved audio episodes</Text>

      
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#777" />
        <TextInput
          placeholder="Search for symptom or condition..."
          placeholderTextColor="#888"
          style={styles.searchInput}
        />
      </View>

     
      <View style={styles.filterRow}>
        <TouchableOpacity style={styles.filterBtn}>
          <Text style={styles.filterText}>Categories</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterBtn}>
          <Text style={styles.filterText}>Symptoms</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterBtn}>
          <Text style={styles.filterText}>Duration</Text>
        </TouchableOpacity>
      </View>

      
      <ScrollView style={{ marginTop: 10 }} showsVerticalScrollIndicator={false}>
        {/* Card 1 */}
        <View style={styles.card}>
          <View style={styles.iconBox}>
            <Ionicons name="lungs-outline" size={32} color="#00A896" />
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Body Systems</Text>
            <Text style={styles.episodeText}>12 Episodes • Updated 3 Jun</Text>
            <Text style={styles.episodeList}>• How your heart works{"\n"}• Breathing and the lungs{"\n"}+ 10 more</Text>
          </View>
        </View>


        <View style={styles.card}>
          <View style={styles.iconBox}>
            <Ionicons name="medkit-outline" size={32} color="#F4A261" />
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Medical Conditions</Text>
            <Text style={styles.episodeText}>27 Episodes • Updated 1 Jun</Text>
            <Text style={styles.episodeList}>• Managing high blood pressure{"\n"}• Understanding depression{"\n"}+ 25 more</Text>
          </View>
        </View>

        
        <View style={styles.card}>
          <View style={styles.iconBox}>
            <Ionicons name="checkmark-done-outline" size={32} color="#3A86FF" />
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Diagnostics</Text>
            <Text style={styles.episodeText}>12 Episodes • Updated 29 May</Text>
            <Text style={styles.episodeList}>• Understanding your ECG{"\n"}• What an MRI can tell you{"\n"}+ 10 more</Text>
          </View>
        </View>
      </ScrollView>

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#c6f0ffff",
    paddingTop: 50,
    paddingHorizontal: 20,
  }, 
  
  title: {
    fontSize: 30,
    fontWeight: "700",
    marginTop: 15,
    color: "#000",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
  },
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  filterBtn: {
    backgroundColor: "#E9F2FF",
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  filterText: {
    color: "#004E89",
    fontWeight: "500",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    flexDirection: "row",
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E9F2FF",
    marginRight: 15,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000",
  },
  episodeText: {
    fontSize: 12,
    color: "#666",
    marginVertical: 3,
  },
  episodeList: {
    fontSize: 13,
    color: "#333",
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderTopWidth: 0.5,
    borderColor: "#ddd",
  },
});
