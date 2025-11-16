@extends('layout-master')

@section('content-layout-master')
    <section id="homeHeader" class="section section--homeHeader homeHeader scrollFrame">
        @include('contents.detail-content-home.home-header-content')
    </section>

    <section id="homeInfo" class="section section--homeInfo homeInfo scrollFrame">
        @include('contents.detail-content-home.home-info-content')
    </section>

    <section id="homeRank" class="section section--homeRank homeRank scrollFrame">
        @include('contents.detail-content-home.home-rank-content')
    </section>

    <section id="homeChar" class="section section--homeChar homeChar scrollFrame">
        @include('contents.detail-content-home.home-char-content')
    </section>

    <section id="homeFeature" class="section section--homeFeature homeFeature scrollFrame">
        @include('contents.detail-content-home.home-feature-content')
    </section>

    <section id="homeAction" class="section section--homeAction homeAction scrollFrame">
        @include('contents.detail-content-home.home-action-content')
    </section>

    <section id="commonFooter" class="section section--commonFooter commonFooter">
        @include('contents.partial-content.common-footer')
    </section>
@endsection
