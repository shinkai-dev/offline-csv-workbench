# CSV Workbench S test data

CSV Workbench S の手動確認用データです
右クリックから「CSV Workbench S: 表で開く」で開いてください

| ファイル | 確認内容 | 文字コード指定 | 区切り文字 | エクスポート初期値の目安 |
|---|---|---|---|---|
| 01_utf8_comma_crlf.csv | 基本、UTF-8、CRLF | 自動判定 | カンマ | CSV / 使用しない / BOMなし / CRLF |
| 02_utf8_bom_lf_all_quoted.csv | UTF-8 BOM、全項目クォート、LF | 自動判定 | カンマ | CSV / すべての項目を囲む / BOMあり / LF |
| 03_shift_jis_cp932_crlf.csv | Shift_JIS、CP932固有文字、半角カナ | 自動判定 | カンマ | CSV / 使用しない / BOMなし / CRLF |
| 04_euc_jp_lf.csv | EUC-JP | EUC-JPを手動指定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 05_iso_2022_jp_lf.csv | ISO-2022-JP | ISO-2022-JPを手動指定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 06_utf16le_bom_tsv.tsv | UTF-16 LE BOM、TSV | 自動判定 | タブ | TSV / 使用しない / BOMあり / CRLF |
| 07_utf16be_bom_csv.csv | UTF-16 BE BOM、一部クォート | 自動判定 | カンマ | CSV / 必要な場合のみ / BOMあり / LF |
| 08_utf8_tsv_lf.tsv | TSV内のカンマと引用符 | 自動判定 | タブ | TSV / 必要な場合のみ / BOMなし / LF |
| 09_semicolon_delimited.csv | セミコロン区切り、カンマ小数 | 自動判定 | セミコロン | CSV / 必要な場合のみ / BOMなし / LF |
| 10_pipe_delimited.csv | パイプ区切り | 自動判定 | パイプ | CSV / 必要な場合のみ / BOMなし / CRLF |
| 11_quoted_multiline_and_spaces.csv | セル内改行、引用符、前後空白、空欄、先頭ゼロ | 自動判定 | カンマ | CSV / 必要な場合のみ / BOMなし / CRLF |
| 12_no_header_ragged_rows.csv | ヘッダーなし、列数不足と余分、空行 | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 13_duplicate_and_blank_headers.csv | 重複ヘッダー、空ヘッダー | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 14_filter_sort_values.csv | フィルター、数値ソート、空欄、日付文字列 | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 15_large_10000_rows.csv | 10000行、分割描画とスクロール | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 16_single_column.csv | 1列だけ | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 17_header_only.csv | ヘッダーだけ | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 18_empty.csv | 空ファイルのエラー表示 | 自動判定 | カンマ | 表示できないこと |
| 19_windows_1252.csv | Windows-1252、欧州文字、ユーロ記号 | Windows-1252を手動指定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 20_cr_only.csv | CRだけの改行 | 自動判定 | カンマ | CSV / 使用しない / BOMなし / CRLF |
| 21_shift_jis_tsv.tsv | Shift_JISのTSV | 自動判定 | タブ | TSV / 使用しない / BOMなし / CRLF |
| 22_utf8_bom_semicolon_all_quoted.csv | BOM、セミコロン、全項目クォート | 自動判定 | セミコロン | CSV / すべての項目を囲む / BOMあり / LF |
| 23_wide_50_columns.csv | 50列、横スクロール、列幅変更 | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 24_long_text_and_formula_like.csv | 長文、絵文字、数式っぽい文字列、URL | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 25_mixed_line_endings.csv | CRLFとLFの混在 | 自動判定 | カンマ | CSV / 使用しない / BOMなし / CRLF |
| 26_utf16le_no_bom.csv | BOMなしUTF-16 LE | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 27_utf16be_no_bom.csv | BOMなしUTF-16 BE | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 28_shift_jis_halfwidth_kana.csv | Shift_JIS半角カナ | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 29_tsv_thousands_separator.tsv | 桁区切りカンマ入りTSV | 自動判定 | タブ | TSV / 使用しない / BOMなし / LF |
| 30_title_rows_then_data.csv | タイトル行の後にデータ | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 31_big_ids_and_exponents.csv | 16桁ID、巨大な指数表記 | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 32_leading_zeros_and_dates.csv | 先頭ゼロ、日付っぽい文字列、数式っぽい文字列 | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 33_escaped_quotes.csv | 引用符のエスケープ、カンマ入り値 | 自動判定 | カンマ | CSV / 必要な場合のみ / BOMなし / LF |
| 34_no_trailing_newline.csv | 末尾改行なし | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 35_empty_quoted_only.csv | 空の引用符だけ | 自動判定 | カンマ | 空1フィールドとして開けること |
| 36_emoji_and_unicode.csv | 絵文字、多言語 | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 37_blank_and_spaces.csv | 空欄と空白だけのセル | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 38_many_rows_50000.csv | 50000行、分割描画と深いスクロール | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 39_single_row_no_header.csv | 1行だけ、ヘッダーなし想定 | 自動判定 | カンマ | CSV / 使用しない / BOMなし / LF |
| 40_all_quoted_shift_jis.csv | Shift_JIS、全項目クォート、CRLF | 自動判定 | カンマ | CSV / すべての項目を囲む / BOMなし / CRLF |

## 追加で見てほしい操作

- セルをダブルクリックして一時修正し、セルと列ヘッダーが黄色くなること
- 修正セルを右クリックして元の値に戻せること
- 検索、列フィルター、ソートを組み合わせても表示が崩れないこと
- エクスポートでタイムスタンプ付きファイル名が提案されること
- 元ファイルが変更されないこと
