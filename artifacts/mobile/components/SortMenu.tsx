import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useColors } from "@/hooks/useColors";
import { SORT_OPTIONS, type ListSortKey } from "@/utils/sort";

interface Props {
  value: ListSortKey;
  onChange: (key: ListSortKey) => void;
}

export function SortMenu({ value, onChange }: Props) {
  const colors = useColors();
  const [open, setOpen] = useState(false);

  const current = SORT_OPTIONS.find((o) => o.key === value) ?? SORT_OPTIONS[0];

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        style={[styles.trigger, { borderColor: colors.border }]}
        hitSlop={8}
      >
        <Ionicons name="swap-vertical" size={14} color={colors.foreground} />
        <Text style={[styles.triggerText, { color: colors.foreground }]} numberOfLines={1}>
          {current.label}
        </Text>
        <Ionicons name="chevron-down" size={14} color={colors.foreground} />
      </Pressable>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable
            style={[
              styles.sheet,
              { backgroundColor: colors.background, borderColor: colors.border },
            ]}
            onPress={(e) => e.stopPropagation()}
          >
            <Text style={[styles.sheetKicker, { color: colors.mutedForeground }]}>
              SORT BY
            </Text>
            {SORT_OPTIONS.map((opt) => {
              const selected = opt.key === value;
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => {
                    onChange(opt.key);
                    setOpen(false);
                  }}
                  style={[
                    styles.row,
                    { borderBottomColor: colors.border },
                  ]}
                >
                  <Text
                    style={[
                      styles.rowLabel,
                      {
                        color: colors.foreground,
                        fontFamily: selected
                          ? "Inter_600SemiBold"
                          : "Inter_400Regular",
                      },
                    ]}
                  >
                    {opt.label}
                  </Text>
                  {selected && (
                    <Ionicons name="checkmark" size={18} color={colors.foreground} />
                  )}
                </Pressable>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    alignSelf: "flex-start",
  },
  triggerText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  sheet: {
    width: "100%",
    maxWidth: 360,
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 8,
  },
  sheetKicker: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 2.5,
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowLabel: {
    fontSize: 15,
  },
});
