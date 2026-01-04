import styled from '@emotion/styled';

const Center = styled.div<{ height?: number; width?: number }>`
  display: flex;
  justify-content: center;
  align-items: center;
  height: ${({ height }) => height ? height + 'px' : 'auto'};
  width: ${({ width }) => width ? width + 'px' : 'auto'};
`;

export default Center;