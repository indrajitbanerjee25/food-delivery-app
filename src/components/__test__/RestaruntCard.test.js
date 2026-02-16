import { render, screen } from '@testing-library/react';
import RestaruntCard from '../RestaruntCard';
import MOCK_DATA from '../mocks/mockData.json';
import '@testing-library/jest-dom';
// import { withPromotedLabel } from './RestaurantCard';

test('Should test Rastarunt Card component with props data', () => {
  render(<RestaruntCard resData={MOCK_DATA} />);
  const restroName = screen.getByText("Ritwika's Kitchn");
  expect(restroName).toBeInTheDocument();
});

// const DummyCard = () => <div>Dummy Card</div>;

// test('Should test Rastarunt Card component with promated label', () => {
//   //   render(<withPromotedLabel props={RestaruntCard} />);
//   //   const restroLabel = screen.getByText('Promoted');
//   //   expect(restroLabel).toBeInTheDocument();
//   const PromotedCard = withPromotedLabel(DummyCard);

//   render(<PromotedCard />);

//   // Check that the label exists
//   expect(screen.getByText('Promoted', { exact: false })).toBeInTheDocument();

//   // Also check that the wrapped component still renders
//   expect(screen.getByText('Dummy Card')).toBeInTheDocument();
// });
