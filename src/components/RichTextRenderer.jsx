import React from 'react';
import { getParsedText } from '../lib/contentLoader';

export default function RichTextRenderer({ filePath }) {
  const blocks = getParsedText(filePath);

  if (!blocks.length) {
    return (
      <div className="rich-callout">
        Không tìm thấy nội dung tại file cấu hình <code>src/content/{filePath}</code>.
      </div>
    );
  }

  return (
    <div className="rich-text">
      {blocks.map((block, index) => {
        if (block.type === 'h2') {
          return <h2 key={index}>{block.text}</h2>;
        }
        if (block.type === 'h3') {
          return <h3 key={index}>{block.text}</h3>;
        }
        if (block.type === 'p') {
          return <p key={index}>{block.text}</p>;
        }
        if (block.type === 'callout') {
          return (
            <div key={index} className="rich-callout">
              {block.text}
            </div>
          );
        }
        if (block.type === 'list') {
          return (
            <ul key={index}>
              {block.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.type === 'specs') {
          return (
            <div key={index} className="specs-table-wrap">
              <div className="specs-table-head">Thông số & Tiêu chuẩn kỹ thuật</div>
              <table className="specs-table">
                <tbody>
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      <th>{row.label}</th>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}
