import { Composition, Still } from 'remotion';
import { HeroPoster, LevelsPoster, PosterBuyut, PosterDonustur, PosterGor } from './Posters';
import { Promo, TOTAL } from './Promo';

export const Root = () => (
  <>
    <Composition id="EcoPromo" component={Promo} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
    <Still id="HeroPoster" component={HeroPoster} width={2400} height={1200} />
    <Still id="PosterGor" component={PosterGor} width={1080} height={1440} />
    <Still id="PosterDonustur" component={PosterDonustur} width={1080} height={1440} />
    <Still id="PosterBuyut" component={PosterBuyut} width={1080} height={1440} />
    <Still id="LevelsPoster" component={LevelsPoster} width={2400} height={820} />
  </>
);
