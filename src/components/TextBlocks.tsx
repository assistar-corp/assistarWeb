import { Fragment } from 'react';
import type { TextBlocks as TextBlockData } from '../data/contentTypes';

export default function TextBlocks({ blocks }: { blocks: TextBlockData }) {
  return (
    <>
      {blocks.map((lines, index) => (
        <Fragment key={index}>
          {lines.map(line => (
            <p key={line.text}>{line.strong ? <strong>{line.text}</strong> : line.text}</p>
          ))}
          {index < blocks.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  );
}
