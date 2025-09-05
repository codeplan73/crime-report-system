import { images } from "@/constants/image";
import { ReportProps } from "@/type";
import React from "react";
import { Image, ScrollView, View } from "react-native";

const Evidence = ({ report }: { report: ReportProps }) => {
  return (
    <ScrollView className="pt-6 px-4 mb-10 bg-white">
      <View className=" items-center justify-center gap-6">
        {/* <Text>🖼 Evidence for report #{report.case_number}</Text> */}

        {report.evidence_file ? (
          <Image
            source={{ uri: report.evidence_file }}
            style={{
              width: "100%",
              height: 400, // fixed numeric height
              borderRadius: 16,
            }}
            resizeMode="cover" // makes it behave like object-cover
          />
        ) : (
          <Image
            source={images.defaultCaseFile}
            style={{ width: "100%", height: 400, borderRadius: 16 }}
            className="w-full h-[400px] rounded-2xl aspect-auto object-cover"
          />
        )}
      </View>
    </ScrollView>
  );
};

export default Evidence;

// import { images } from "@/constants/image";
// import { ReportProps } from "@/type";
// import React, { useState } from "react";
// import {
//   ActivityIndicator,
//   Image,
//   ScrollView,
//   View,
//   StyleSheet,
// } from "react-native";

// const Evidence = ({ report }: { report: ReportProps }) => {
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);

//   return (
//     <ScrollView className="pt-6 px-4 mb-10">
//       <View className="items-center justify-center gap-6">
//         {report.evidence_file && !error ? (
//           <View style={styles.imageWrapper}>
//             {loading && (
//               <ActivityIndicator
//                 size="large"
//                 color="#2563EB"
//                 style={styles.loader}
//               />
//             )}
//             <Image
//               source={{ uri: report.evidence_file }}
//               style={styles.image}
//               resizeMode="cover"
//               onLoadStart={() => setLoading(true)}
//               onLoadEnd={() => setLoading(false)}
//               onError={() => {
//                 setError(true);
//                 setLoading(false);
//               }}
//             />
//           </View>
//         ) : (
//           <Image
//             source={images.defaultCaseFile}
//             style={styles.image}
//             resizeMode="cover"
//           />
//         )}
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   imageWrapper: {
//     width: "100%",
//     height: 400,
//     borderRadius: 16,
//     overflow: "hidden",
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#F3F4F6", // placeholder bg
//   },
//   loader: {
//     position: "absolute",
//     zIndex: 1,
//   },
//   image: {
//     width: "100%",
//     height: 400,
//     borderRadius: 16,
//   },
// });

// export default Evidence;
