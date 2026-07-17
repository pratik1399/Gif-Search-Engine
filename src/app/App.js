import React from "react";
import { searchGifs } from "../api/giphyApi";
import AnalysisPanel from "../components/AnalysisPanel";
import GifList from "../components/GifList/GifList";
import GifModal from "../components/GifModal";
import SearchBar from "../components/SearchBar";
import { analyzeText } from "../utils/nlpAnalyzer";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      gifs: [],
      analysis: null,
      originalText: "",
      selectedGif: null,
      modalIsOpen: false,
      isLoading: false,
      error: ""
    };
  }

  openModal(gif) {
    this.setState({
      modalIsOpen: true,
      selectedGif: gif
    });
  }

  closeModal() {
    this.setState({
      modalIsOpen: false,
      selectedGif: null
    });
  }

  handleTermChange(term) {
    if (!term.trim()) {
      this.setState({
        gifs: [],
        analysis: null,
        originalText: "",
        isLoading: false,
        error: ""
      });
      return;
    }

    const analysis = analyzeText(term);

    this.setState({
      analysis,
      originalText: term,
      isLoading: true,
      error: ""
    });

    searchGifs(analysis.searchQuery, (err, res) => {
      if (err || !res.body) {
        this.setState({
          gifs: [],
          isLoading: false,
          error: "Could not load GIF recommendations. Please try another sentence."
        });
        return;
      }

      this.setState({
        gifs: res.body.data,
        isLoading: false
      });
    });
  }

  render() {
    return (
      <div className="app">
        <SearchBar onTermChange={term => this.handleTermChange(term)} />
        <AnalysisPanel analysis={this.state.analysis} originalText={this.state.originalText} />
        {this.state.isLoading && <p className="status">Finding recommended GIFs...</p>}
        {this.state.error && <p className="status error">{this.state.error}</p>}
        <GifList
          gifs={this.state.gifs}
          onGifSelect={selectedGif => this.openModal(selectedGif)}
        />
        <GifModal
          modalIsOpen={this.state.modalIsOpen}
          selectedGif={this.state.selectedGif}
          onRequestClose={() => this.closeModal()}
        />
      </div>
    );
  }
}

export default App;
