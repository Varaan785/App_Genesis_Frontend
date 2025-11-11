import styled from 'styled-components'

export const Container = styled.div`
  padding: 24px;
  color: #c5c6c7;
  max-width: 960px;
  margin: 0 auto;
`

export const Title = styled.h1`
  color: #66fcf1;
  margin-bottom: 8px;
`

export const Section = styled.section`
  background: #1f2833;
  border-radius: 12px;
  padding: 16px;
  margin: 16px 0;
  box-shadow: 0 0 12px #45a29e55;
`

export const List = styled.ul`
  margin: 8px 0 0 0;
  padding-left: 16px;
  li { margin: 4px 0; }
`

export const Progress = styled.div`
  background: #0b0c10;
  border-radius: 8px;
  overflow: hidden;
  height: 12px;
  margin: 6px 0 8px 0;
  & > div { background: #66fcf1; height: 100%; }
`
