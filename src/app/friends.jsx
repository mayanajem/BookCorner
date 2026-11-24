import { Link } from "expo-router";
import { Text } from "react-native";
import ReaderScreen from "../components/ReaderScreen";
import ReaderSection, { readerText } from "../components/ReaderSection";
import { sampleFriends } from "../data/sampleFriends";

export default function FriendsScreen() {
  return (
    <ReaderScreen title="Friends & activity">
      {sampleFriends.map((friend) => (
        <ReaderSection key={friend.id} title={friend.name}>
          <Text style={readerText.body}>Currently reading {friend.reading}</Text>
          <Text style={readerText.body}>Liked {friend.favorite} · {friend.rating} / 5</Text>
          <Text style={readerText.body}>{friend.review}</Text>
          <Link
            href={{ pathname: "/profile", params: { friendId: friend.id } }}
            style={readerText.action}
          >
            View {friend.name}’s profile
          </Link>
        </ReaderSection>
      ))}
    </ReaderScreen>
  );
}
