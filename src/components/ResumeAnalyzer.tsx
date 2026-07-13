import { StyleSheet, Text, View } from 'react-native';

export default function ResumeAnalyzer({ resumeText, jobDescription }: { resumeText: string, jobDescription?: string }) {
  // BACKEND TODO: Replace these with AI API calls
  const atsScore = resumeText.length > 0 ? 85 : 0; 
  const suggestions = jobDescription ? ["Add 'TypeScript' to skills", "Quantify your impact in the last role"] : ["Upload a JD to see suggestions"];

  return (
    <View style={styles.container}>
      <Text style={styles.scoreText}>ATS Score: {atsScore}%</Text>
      
      <Text style={styles.subTitle}>Required Changes:</Text>
      {suggestions.map((s, i) => (
        <Text key={i} style={styles.suggestion}>• {s}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#FFF', borderRadius: 20, marginVertical: 10 },
  scoreText: { fontSize: 28, fontWeight: '800', color: '#2563EB', textAlign: 'center' },
  subTitle: { fontSize: 16, fontWeight: '700', marginTop: 15 },
  suggestion: { fontSize: 14, color: '#475569', marginTop: 5 }
});