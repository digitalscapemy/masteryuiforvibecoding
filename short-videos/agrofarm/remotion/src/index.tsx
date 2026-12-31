import {Composition, registerRoot} from 'remotion';
import {LOOPS} from './agrofarm';

const Root = () => (
  <>
    {LOOPS.flatMap(({id, C}) => [
      <Composition key={id} id={id} component={C} width={1920} height={1080} fps={30} durationInFrames={300} />,
      <Composition key={id + '-60'} id={id + '-60'} component={C} width={1920} height={1080} fps={60} durationInFrames={600} />,
    ])}
  </>
);
registerRoot(Root);
