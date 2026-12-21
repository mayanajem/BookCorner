import { useAuth } from "../context/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, Text } from "react-native";
import ReaderScreen from "../components/ReaderScreen";
import ReaderSection, { readerText } from "../components/ReaderSection";
import { sampleFriends } from "../data/sampleFriends";

const chapterGoal = 5;

function getStorageKey() {
  const monday = new Date();
  const daysSinceMonday = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - daysSinceMonday);
  return `bookcorner-challenge-${monday.getFullYear()}-${monday.getMonth() + 1}-${monday.getDate()}`;
}

export default function ChallengesScreen() {
  const { user } = useAuth();
  const [storageKey] = useState(() => getStorageKey() + "-" + user.id);
  const [chapters, setChapters] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(storageKey)
      .then((value) => {
        if (active && value !== null) setChapters(Math.min(chapterGoal, Math.max(0, Number(value) || 0)));
      })
      .catch(() => { if (active) setLoadError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [storageKey]);

  async function saveProgress(nextCount) {
    setSaving(true);
    setMessage("");
    try {
      await AsyncStorage.setItem(storageKey, String(nextCount));
      setChapters(nextCount);
      setMessage(nextCount === 0 ? "You joined the challenge." :
        nextCount === chapterGoal ? "Challenge complete!" : "Chapter logged.");
    } catch {
      setMessage("Could not save your progress. Try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <ReaderScreen title="Challenges">
      <ReaderSection title="Read five chapters this week">
        {sampleFriends.map((friend) => (
          <Text key={friend.id} style={readerText.body}>
            {friend.name}: {friend.challengeChapters} / {chapterGoal} chapters
          </Text>
        ))}
        {(loading || saving) && <ActivityIndicator color="#29483E" />}
        {loadError && (
          <Text accessibilityRole="alert" style={readerText.error}>
            Could not load your progress. Reopen Challenges to try again.
          </Text>
        )}
        {!loading && !loadError && (
          chapters === null ? (
            <Pressable accessibilityRole="button" disabled={saving} onPress={() => saveProgress(0)}>
              <Text style={readerText.action}>Join challenge</Text>
            </Pressable>
          ) : (
            <>
              <Text style={readerText.body}>You: {chapters} / {chapterGoal} chapters</Text>
              {chapters < chapterGoal && (
                <Pressable accessibilityRole="button" disabled={saving} onPress={() => saveProgress(chapters + 1)}>
                  <Text style={readerText.action}>Log one chapter</Text>
                </Pressable>
              )}
            </>
          )
        )}
        {message ? <Text accessibilityRole="alert" style={readerText.body}>{message}</Text> : null}
      </ReaderSection>
    </ReaderScreen>
  );
}
