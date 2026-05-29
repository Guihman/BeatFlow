import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton } from '../components/AppButton';
import { MusicCard } from '../components/MusicCard';
import { colors } from '../constants/colors';
import { useFavorites } from '../context/FavoritesContext';
import { musicas } from '../data/musicas';

export default function HomeScreen() {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={musicas}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.container}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.greeting}>Olá, ouvinte 👋</Text>
            <Text style={styles.title}>BeatFlow</Text>
            <Text style={styles.subtitle}>Destaques da semana para você ouvir agora.</Text>

            <View style={styles.playlistBox}>
              <Text style={styles.playlistLabel}>Playlist em destaque</Text>
              <Text style={styles.playlistTitle}>Vibes para estudar</Text>
              <Text style={styles.playlistDescription}>Lo-fi, synth e pop leve para manter o foco.</Text>
            </View>

            <AppButton title="Ver favoritos" variant="secondary" onPress={() => router.push('/favoritos')} />
            <Text style={styles.sectionTitle}>Músicas</Text>
          </View>
        }
        renderItem={({ item }) => (
          <MusicCard
            musica={item}
            favorite={isFavorite(item.id)}
            onFavoritePress={() => toggleFavorite(item.id)}
            onPress={() => router.push({ pathname: '/player', params: { id: item.id } })}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    padding: 20,
    paddingBottom: 36,
  },
  header: {
    gap: 12,
    marginBottom: 10,
  },
  greeting: {
    color: colors.muted,
    fontSize: 16,
  },
  title: {
    color: colors.text,
    fontSize: 42,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
  },
  playlistBox: {
    backgroundColor: colors.surfaceLight,
    borderRadius: 22,
    padding: 18,
    marginVertical: 8,
  },
  playlistLabel: {
    color: colors.secondary,
    fontWeight: '800',
    marginBottom: 8,
  },
  playlistTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
  },
  playlistDescription: {
    color: colors.muted,
    marginTop: 6,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 10,
  },
});
